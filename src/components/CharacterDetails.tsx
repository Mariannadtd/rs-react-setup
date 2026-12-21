import { useNavigate, useParams, useSearchParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';
import type { Character } from '../types/character';

function DetailsContent({ character }: { character: Character }) {
  return (
    <>
      <img className="detail-image" src={character.image} alt={character.name} />

      <h2>{character.name}</h2>

      <dl className="detail-list">
        <dt>Status</dt>
        <dd>{character.status}</dd>

        <dt>Species</dt>
        <dd>{character.species}</dd>

        <dt>Gender</dt>
        <dd>{character.gender}</dd>

        <dt>Origin</dt>
        <dd>{character.origin.name}</dd>

        <dt>Location</dt>
        <dd>{character.location.name}</dd>
      </dl>
    </>
  );
}

export function CharacterDetails() {
  const { characterId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { character, isLoading, error } = useCharacter(characterId);

  function handleClose() {
    const query = searchParams.toString();

    navigate(`/characters${query ? `?${query}` : '?page=1'}`);
  }

  return (
    <>
      <button
        className="details-backdrop"
        type="button"
        aria-label="Close details overlay"
        onClick={handleClose}
      />

      <aside className="character-details" aria-label="Character details">
        <button
          className="detail-close"
          type="button"
          aria-label="Close character details"
          onClick={handleClose}
        >
          Close
        </button>

        {isLoading && <p>Loading character details...</p>}
        {error && <p role="alert">{error}</p>}
        {character && <DetailsContent character={character} />}
      </aside>
    </>
  );
}
