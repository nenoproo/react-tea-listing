import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as faStarSolid } from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarRegular } from '@fortawesome/free-regular-svg-icons';

function TeaCard({ tea }) {
  return (
    <article className="mb-7">
      <div className="relative">
        <span
          className={`${tea.popular ? 'inline' : 'hidden'} top-2 left-2 absolute bg-tag-bg p-2 py-1 rounded-full text-xs`}
        >
          Popular
        </span>
        <img src={tea.image} className="rounded-xl" alt={`${tea.name} tea`} />
      </div>

      <div className="flex justify-between mt-3 font-semibold">
        <h3 className="text-white">{tea.name}</h3>
        <span className="bg-price-bg px-2 py-0.5 rounded-sm">{tea.price}</span>
      </div>

      <div className="flex justify-between mt-2">
        {/* ѕвездата е декоративна - игнорирај го овој елемент за скрин ридери. Добра accessibility навика */}
        <div className="flex">
          <span aria-hidden="true" className="mr-2 text-body-text">
            <FontAwesomeIcon
              icon={tea.rating === '0' ? faStarRegular : faStarSolid}
              className={`${tea.rating === '0' ? 'text-body-text' : 'text-amber-400'}`}
            />
          </span>
          <p
            className={`${tea.rating === '0' ? 'text-body-text font-semibold' : 'text-white'}`}
          >
            {tea.rating === '0' ? 'No Rating' : tea.rating}
            <span
              className={`ml-2 text-body-text font-semibold ${tea.rating === '0' ? 'hidden' : 'inline'}`}
            >{`(${tea.votes})`}</span>
          </p>
        </div>
        <span
          className={`${tea.avaliable ? 'hidden' : 'inline'} font-bold text-sold-out-text`}
        >
          Sold Out
        </span>
      </div>
    </article>
  );
}

export default TeaCard;
