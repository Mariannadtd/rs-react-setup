import { Link, useLocation } from 'react-router';
import type { Character } from '../types/character';

interface CardProps {
  character: Character;
}

export function Card({ character }: CardProps) {
  const location = useLocation();
  return (
    <article className="character-card">
      <img className="character-image" src={character.image} alt={character.name} />

      <div className="character-content">
        <h2 className="character-name">{character.name}</h2>
        <p className="character-status">
          {character.status} · {character.species}
        </p>
        <Link className="character-link" to={`/characters/${character.id}${location.search}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
