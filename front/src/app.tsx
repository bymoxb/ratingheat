import { useState } from 'preact/hooks'
import ConfigMinimal from './components/config'
import Footer from './components/footer'
import Heatmap from './components/heatmap'
import { SerieDetail } from './components/serie.detail'
import { SeriesSelect } from "./components/serie.select"
import WelcomeMessage from './components/welcome.message'
import ConfigProvider from './config.provider'
import { useGetEpisodes, useGetSerieById, useQuery, useSearchSeries } from './hooks'
import type { Serie } from './type'

const Q_ID = "id"

function BeforeApp() {

  const { setQueryParam, getQueryParam } = useQuery();

  const [serieSelected, setSerieSelected] = useState<Serie | null>(null)

  const [search, gettingSeries] = useSearchSeries()
  const [episodes] = useGetEpisodes(serieSelected)

  useGetSerieById(getQueryParam(Q_ID), setSerieSelected)

  const handleSerieChange = (serie: Serie | null) => {
    setSerieSelected(serie);
    setQueryParam(Q_ID, serie?.tconst ?? "");
  };

  return (
    <main className="container mx-auto p-3 md:p-6 lg:p-8">

      <SeriesSelect
        loadOptions={search}
        loading={gettingSeries}
        value={serieSelected}
        onChange={handleSerieChange}
      />

      <div className="flex flex-col mt-4 gap-4">

        <ConfigMinimal />

        {serieSelected ? (
          <>
            <SerieDetail serie={serieSelected} />
            <div className="overflow-x-auto">
              <Heatmap episodes={episodes} />
            </div>
          </>
        ) : (
          <WelcomeMessage />
        )}

      </div>

      <Footer />

    </main>
  )
}

export function App() {
  return (
    <ConfigProvider>
      <BeforeApp />
    </ConfigProvider>
  )
}
