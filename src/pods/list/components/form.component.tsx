import { Input } from "@/common";
import React from "react";

interface Props {
    onSubmit: (value: string) => void;
}
export const Form: React.FC<Props> = (props) => {
  const [ value, setValue ] = React.useState("");
  const { onSubmit } = props;

   const onSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (value) {
      onSubmit(value);
    } else {
      onSubmit("lemoncode");
    }
  };

  return (
    <form onSubmit={onSearch}>
      <Input value={value} onChange={(newValue) => setValue(newValue)} />
    </form>
  )
};