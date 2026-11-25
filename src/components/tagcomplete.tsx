// Tag input with suggestions, css requires daisyui with tailwindcss
import { type ChangeEvent, type KeyboardEvent, useRef, useState } from "react";

type TagCompleteProps = {
  possibleValues: string[];
  handleKeydown: (event: KeyboardEvent<HTMLInputElement>) => void;
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
  tags: string[];  //used to set tags when editing
};

export function TagComplete({
  possibleValues,
  handleKeydown,
  setTags,
  tags
}: TagCompleteProps) {

  const defaulttagstr = tags.length === 0 ? "" : tags.toString();
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState(defaulttagstr);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    // value is what is currently in the input
    const value = event.target.value.toUpperCase();
    let lookup = "";

    // we want all tags to be uppercase

    // get any part after the last , if there is a comma
    if (value.indexOf(",") > -1) {
      lookup = value.substring(value.lastIndexOf(",") + 1);
      console.log(lookup);
    } else {
      lookup = value;
    }

    setInputValue(value);
    setTags(value.split(","));

    if (lookup.length > 0) {
      const filteredSuggestions = possibleValues.filter((suggestion) =>
        //This filters the suggestions but doesn't filter out tags already in the input
        // ex: input contains jill,Ji will still show jill if in suggestions
        //suggestion.toLowerCase().includes(lookup.toLowerCase()),
        suggestion.toLowerCase().startsWith(lookup.toLowerCase()),
      );
      // So we need to also filter tags already in input
      // given value = "John, home, bank, j" will return ['john','home','bank']
      const tags = value.toLowerCase().split(",").slice(0, -1);
      const finalFilteredSuggestions = filteredSuggestions.filter(
        (suggestion) => !tags.includes(suggestion.toLowerCase()),
      );
      setSuggestions(finalFilteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (value: string) => {
    // need to add the accepted suggestion to end of input after last , or just add it
    var str = "";
    const lastindex = inputValue.lastIndexOf(",");
    if (lastindex !== -1) {
      // add the suggestion to end
      str = inputValue.slice(0, lastindex) + "," + value;
    } else {
      // replace with suggestion as its first tag
      str = value;
    }

    setSuggestions([]);
    setInputValue(str);
    setTags(str.split(","));
    inputRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    handleKeydown(e);
    if (e.key === "Enter") {
      // if suggestions.length === 1 then add the suggestion
      if (suggestions.length === 1) {
        handleSuggestionClick(suggestions[0]);
      }
      inputRef.current?.focus();
    }
    //setInputValue((prevValue) => prevValue + e.key.toUpperCase());
  };

  return (
    <>
      <input
        id="taginput"
        name="taginput"
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls="autocomplete-list"
        onKeyDown={onKeyDown}
        className="input w-full"
        autoFocus
        ref={inputRef}
      />
      <div className="relative w-full">
        {suggestions.length > 0 && (
          <ul
            id="autocomplete-list"
            className="absolute top-full z-20 join bg-base-200 rounded-box  shadow-md"
            role="listbox"
          >
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                role="option"
                className="join-item p-4 pb-2 text-xs opacity-60 tracking-wide"
              >
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default TagComplete;
