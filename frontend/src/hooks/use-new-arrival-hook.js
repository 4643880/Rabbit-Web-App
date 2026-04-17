import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { selectNewArrivalsList, selectProductError } from '../features/products/products-selectors';
import { useSelector } from 'react-redux';
import { fetchNewArrivals } from '../features/products/products-thunk';
import { STORAGE_KEYS } from '../core/storage-keys';
import { toast } from 'sonner';

export const useNewArrivalHook = () => {
  const dispatch = useDispatch();
  const newArrivalsList = useSelector(selectNewArrivalsList);

  const scrollRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);


  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleOnMouseDown = event => {
    const container = scrollRef.current;
    if (!container) return;

    setIsDragging(true);
    setStartX(event.pageX - container.offsetLeft);
    setScrollLeftStart(container.scrollLeft);
  };

  const handleOnMouseMove = event => {
    if (!isDragging) return;
    const container = scrollRef.current;
    if (!container) return;

    event.preventDefault();

    const x = event.pageX - container.offsetLeft;
    const walk = x - startX;
    container.scrollLeft = scrollLeftStart - walk;
  };

  const handleOnMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const scrollFunc = direction => {
    const scrollAmount = direction === 'left' ? -300 : 300;
    const container = scrollRef.current;
    if (!container) return;

    if (direction === 'left' && canScrollLeft) {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }

    if (direction === 'right' && canScrollRight) {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const updateScrollButton = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth < container.scrollWidth
    );
  };

  useEffect(() => {
    dispatch(fetchNewArrivals());
  }, [dispatch]);
  

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.addEventListener('scroll', updateScrollButton);
    updateScrollButton();

    return () => {
      container.removeEventListener('scroll', updateScrollButton);
    };
  });

  return {
    scrollRef,
    isDragging,
    newArrivalsList,
    handleOnMouseDown,
    handleOnMouseMove,
    handleOnMouseUpOrLeave,
    scrollFunc,
    canScrollLeft,
    canScrollRight
  };
};
