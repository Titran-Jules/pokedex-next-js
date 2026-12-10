import type { PokemonType } from "../../types/pokemon";

interface TypeIconProps {
    type: PokemonType;
    style?: string;
}

export default function TypeIcon({ type, style }: TypeIconProps) {
    const typeClass = type + " " + style;
    return (
        <img src={`/icons/${type}.svg`} alt={`Type: ${type}`} className={typeClass}/>
    )
}
