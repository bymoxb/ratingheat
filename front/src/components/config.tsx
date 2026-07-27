import { useConfig } from "../config.provider"

export default function ConfigMinimal() {
    const { config, changeConfig } = useConfig()

    return (
        <section className="flex flex-wrap items-center gap-4 text-sm text-gray-300">

            <label
                htmlFor="show-headers"
                className="flex cursor-pointer items-center gap-2"
            >
                <input
                    id="show-headers"
                    type="checkbox"
                    checked={config.showHeaders}
                    onChange={(e) =>
                        changeConfig("showHeaders", e.currentTarget.checked)
                    }
                    className="accent-sky-500"
                />

                Show headers
            </label>

            {/* <label
                htmlFor="gotoimdb"
                className="flex cursor-pointer items-center gap-2"
            >
                <input
                    id="gotoimdb"
                    type="checkbox"
                    checked={config.gotoimdb}
                    onChange={(e) =>
                        changeConfig("gotoimdb", e.currentTarget.checked)
                    }
                    className="accent-sky-500"
                />
                Cell clikcleable
            </label> */}


            <div className="flex items-center gap-2">

                <span className="text-gray-300 font-bold">
                    Direction:
                </span>

                <label className="flex cursor-pointer items-center gap-1">
                    <input
                        type="radio"
                        name="direction"
                        checked={config.direction === "vertical"}
                        onChange={() =>
                            changeConfig("direction", "vertical")
                        }
                        className="accent-sky-500"
                    />

                    Vertical
                </label>

                <label className="flex cursor-pointer items-center gap-1">
                    <input
                        type="radio"
                        name="direction"
                        checked={config.direction === "horizontal"}
                        onChange={() =>
                            changeConfig("direction", "horizontal")
                        }
                        className="accent-sky-500"
                    />

                    Horizontal
                </label>

            </div>

        </section>
    )
}
