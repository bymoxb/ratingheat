package app

import (
	"fmt"
	"log/slog"
	"os"
	"os/exec"

	"github.com/bymoxb/ratingheat/internal/application/services"
	"github.com/bymoxb/ratingheat/internal/infra/config"
	"github.com/bymoxb/ratingheat/internal/infra/http/controllers"
	"github.com/bymoxb/ratingheat/internal/infra/http/static"
	"github.com/bymoxb/ratingheat/internal/infra/persistence/sqlite"
	"github.com/gin-gonic/gin"
	"github.com/robfig/cron/v3"
	"gorm.io/gorm"
)

type App struct {
	router *gin.Engine
	cron   *cron.Cron
	cfg    *config.Config
}

func NewApp() (*App, error) {

	var err error
	var cfg *config.Config
	var db *gorm.DB

	if cfg, err = config.LoadEnv(); err != nil {
		return nil, err
	}

	slog.Info("Configuration loaded", "env", cfg)

	if db, err = config.InitDB(cfg); err != nil {
		return nil, err
	}

	if err = sqlite.Migrate(db); err != nil {
		return nil, err
	}

	cjr := cron.New()
	router := gin.Default()

	apiGroups := router.Group("/api")

	setupAPIRoutes(db, apiGroups)

	if err = static.SetupStaticRoutes(router); err != nil {
		return nil, err
	}

	if err = setupImporter(cfg); err != nil {
		return nil, err
	}

	if err = setupOrigins(cfg, router); err != nil {
		return nil, err
	}

	if err = registerCrons(cjr, cfg); err != nil {
		return nil, err
	}

	return &App{
		router: router,
		cron:   cjr,
		cfg:    cfg,
	}, nil
}

func setupImporter(cfg *config.Config) error {

	if _, err := os.Stat(cfg.ImporterPath); os.IsNotExist(err) {
		return fmt.Errorf("rating importer script does not exist at path: %s", cfg.ImporterPath)
	}

	if cfg.ImportONStartUp {
		slog.Info("Running initial import on startup")
		go runImporter(cfg)
	}

	return nil
}

func runImporter(cfg *config.Config) {

	cmd := exec.Command(cfg.ImporterPath)

	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	cmd.Stdin = os.Stdin

	if err := cmd.Run(); err != nil {
		slog.Error("Importer finished with error", "error", err)
		return
	}
}

func setupAPIRoutes(db *gorm.DB, groups *gin.RouterGroup) {
	serieRepository := sqlite.NewSerieRepositoryImpl(db)
	serieService := services.NewSerieService(serieRepository)
	serieController := controllers.NewSerieController(serieService)

	groups.GET("/series", serieController.SearchSeries)
	groups.GET("/series/:id", serieController.GetSerieById)
	groups.GET("/series/:id/episodes", serieController.GetEpisodesBySerieId)
}

func setupOrigins(cfg *config.Config, router *gin.Engine) error {

	if !cfg.IsProd {
		return nil
	}

	if cfg.TrustedPlatform != "" {
		switch cfg.TrustedPlatform {
		case "cloudflare":
			router.TrustedPlatform = gin.PlatformCloudflare
		default:
			return fmt.Errorf("unsupported trusted platform: %s", cfg.TrustedPlatform)
		}
	}

	if err := router.SetTrustedProxies(cfg.TrustedProxies); err != nil {
		return fmt.Errorf("error setting trusted proxies: %w", err)
	}

	return nil
}

func registerCrons(scheduler *cron.Cron, cfg *config.Config) error {
	_, err := scheduler.AddFunc(cfg.CronValue, func() {
		slog.Debug("Start cron importer")
		runImporter(cfg)
		slog.Debug("End cron importer")
	})

	if err != nil {
		return fmt.Errorf("error adding job to the scheduler: %w", err)
	}

	return nil
}

func (self *App) Run() error {
	self.cron.Start()
	return self.router.Run()
}

func (self *App) Close() {
	self.cron.Stop()
}
