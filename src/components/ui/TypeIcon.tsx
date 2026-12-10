import Image from "next/image";
import type { PokemonType } from "../../types/pokemon";

interface TypeIconProps {
    type: PokemonType;
    style?: string;
}

export default function TypeIcon({ type, style }: TypeIconProps) {
    const typeClass = [type, style].filter(Boolean).join(" ");
    return (
        <Image
            src={`/icons/${type}.svg`}
            alt={`Type: ${type}`}
            width={16}
            height={16}
            unoptimized
            className={typeClass}
        />
    );
}
