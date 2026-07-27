import { createContext, type ComponentChildren } from "preact";
import { useContext, useState } from "preact/hooks";


type ConfigState = {
    showSeasonHeader: boolean;
    showEpisodeHeader: boolean;
    showHeaders: boolean;
    gotoimdb: boolean;
    direction: "horizontal" | "vertical";
};

type ConfigContextProps = {
    config: ConfigState;
    changeConfig: <K extends keyof ConfigState>(
        key: K,
        value: ConfigState[K]
    ) => void;
};

const ConfigContext = createContext<ConfigContextProps>(null!);

const ConfigProvider = ({
    children,
}: {
    children: ComponentChildren;
}) => {
    const [state, setState] = useState<ConfigState>({
        direction: "vertical",
        showSeasonHeader: true,
        showEpisodeHeader: true,
        showHeaders: true,
        gotoimdb: false,
    });

    const changeConfig: ConfigContextProps["changeConfig"] = (key, value) => {
        setState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <ConfigContext.Provider
            value={{
                config: state,
                changeConfig,
            }}
        >
            {children}
        </ConfigContext.Provider>
    );
};

export const useConfig = () => {
    const context = useContext(ConfigContext);

    if (!context) {
        throw new Error("Please wrap in `ConfigProvider` before use `useConfig`");
    }

    return context;
};

export default ConfigProvider;
