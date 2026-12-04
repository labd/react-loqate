import clsx from 'clsx';
import React, {
  type ForwardRefExoticComponent,
  forwardRef,
  type InputHTMLAttributes,
  type Ref,
  type RefAttributes,
} from 'react';
import './DefaultInput.css';

const DefaultInput: ForwardRefExoticComponent<
  InputHTMLAttributes<HTMLInputElement> & RefAttributes<HTMLInputElement>
> = forwardRef(
  (
    props: InputHTMLAttributes<HTMLInputElement>,
    ref: Ref<HTMLInputElement>
  ): React.JSX.Element => {
    const { className, ...rest } = props;

    return (
      <input
        className={clsx('react-loqate-input', className)}
        ref={ref}
        {...rest}
      />
    );
  }
);

export default DefaultInput;
