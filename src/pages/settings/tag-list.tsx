// List all tags

//import { useLoaderData } from "react-router";
import type { ITagMetadata } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../lib/dexie/db";
import { useState } from "react";

export const TagList = () => {
  // Change from loader to useLiveQuery so we can edit on this page and see changes
    // const { tags } = useLoaderData() as { tags: ICategory[] };
    
    const [error, setError] = useState<string>("");

    const tags = useLiveQuery(
        () => 
            db.tagmetadata.orderBy('tag').toArray()
        
    );
    if (!tags) return null;
  function doCancelDelete(): void {
    setError("");
    throw new Error("Function not implemented.");
  }

  function doDelete(): void {
    throw new Error("Function not implemented.");
  }

  function handleDelete(tag: ITagMetadata): void {
    console.log(tag);
    throw new Error("Function not implemented.");
  }

  function handleEdit(tag: ITagMetadata): void {
    console.log(tag);
    throw new Error("Function not implemented.");
  }

  return (
    <div className="flex flex-col">
      <h1 className="text-center">Tag List</h1>
      <p>Tags are created when entering income or expense and become suggestions for both!</p>
      <div className="flex justify-center">
        <ul className="list bg-base-100 rounded-box shadow-md">
          {[...tags].map((tag: ITagMetadata) => (
            <li key={tag.tag} className="list-row">
              <div className="list-col-grow">
                <input
                  type="text"
                  id={tag.tag}
                  name={tag.tag}
                  className="input w-full"
                          value={tag.tag}
                          disabled={true}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
