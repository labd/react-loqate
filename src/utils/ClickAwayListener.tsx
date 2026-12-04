import {
  cloneElement,
  type ReactElement,
  type Ref,
  useEffect,
  useRef,
} from 'react';

interface ClickAwayListenerProps {
  children: ReactElement<{ ref?: Ref<HTMLElement> }>;
  onClickAway: () => void;
}

export default function ClickAwayListener({
  children,
  onClickAway,
}: ClickAwayListenerProps): ReactElement {
  const nodeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickAway = (event: Event) => {
      const target = event.target as Node;

      if (nodeRef.current && !nodeRef.current.contains(target)) {
        onClickAway();
      }
    };

    document.addEventListener('click', handleClickAway, true);
    document.addEventListener('mousedown', handleClickAway, true);
    document.addEventListener('touchstart', handleClickAway, true);

    return () => {
      document.removeEventListener('click', handleClickAway, true);
      document.removeEventListener('mousedown', handleClickAway, true);
      document.removeEventListener('touchstart', handleClickAway, true);
    };
  }, [onClickAway]);

  return cloneElement(children, { ref: nodeRef });
}
