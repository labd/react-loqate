import clsx from 'clsx';
import React, {
  type ForwardRefExoticComponent,
  forwardRef,
  type OlHTMLAttributes,
  type Ref,
  type RefAttributes,
} from 'react';
import './DefaultList.css';

const DefaultList: ForwardRefExoticComponent<
  OlHTMLAttributes<HTMLUListElement> & RefAttributes<HTMLUListElement>
> = forwardRef(
  (
    props: OlHTMLAttributes<HTMLUListElement>,
    ref: Ref<HTMLUListElement>
  ): React.JSX.Element => {
    const { className, ...rest } = props;

    return (
      <ul
        className={clsx('react-loqate-default-list', className)}
        ref={ref}
        {...rest}
      />
    );
  }
);

export default DefaultList;
