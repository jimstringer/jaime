// List all categories

//import { useLoaderData } from "react-router";
import type { ICategory, ICategoryFormData } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { addCategory, db, updateCategory } from "../../lib/dexie/db";
import { useState, type ChangeEvent } from "react";
import { toTitleCase } from "../../lib/utils";

export const Categories = () => {
  // Change from loader to useLiveQuery so we can edit on this page and see changes
  // const { categories } = useLoaderData() as { categories: ICategory[] };

  const [error, setError] = useState<string>("");
  const [editcat, setEditCat] = useState<ICategory>();
  const [catname, setCatName] = useState("");
  const [catactive, setCatActive] = useState(true);
  const [isEdit, setIsEdit] = useState(true); //true for edit
  
  const categories = useLiveQuery(() =>
    db.categories.orderBy("name").toArray(),
  );
  if (!categories) return null; // still loading

  function doCancelEdit(): void {
    //clicking the button should close the dialog
    setEditCat(undefined);
    setCatName("");
    setError("");
  }

  function handleAdd(): void {
    setError("");
    setEditCat(undefined);
    setIsEdit(false);
    setCatName('');
    document.querySelector<HTMLDialogElement>("#editcat")?.showModal();
  }

  function handleEdit(cat: ICategory): void {
    setIsEdit(true);
    setError("");
    setEditCat(cat);
    setCatName(cat.name);
    setCatActive(cat.is_active);
    document.querySelector<HTMLDialogElement>("#editcat")?.showModal();
  }

  async function doSave(){
    // first check name > 1 character and unique
    setError("");
    if ( catname && catname.length > 1) {
    } else {
      //name to short
      setError("Category name must be at least 2 characters");
      return
    }
    const notunique =
      Array.isArray(categories) &&
      categories.some((s) => s.name.toLowerCase() === catname.toLowerCase());
    if (notunique) {
      setError(`Category name ${catname} must be unique!`);
      return
    }
    if (isEdit && editcat) {
        const updates: ICategoryFormData = {
          name: catname,
          parent_id: editcat.parent_id,
          color: editcat.color,
          sort_order: editcat.sort_order,
          is_active: catactive,
        };
      try {
        await updateCategory(editcat.id, updates);
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "Unable to save category");
      }
    } else {
      // add new category
      const newcat: ICategoryFormData = {
        name: catname,
        parent_id: null,
        color: '',
        sort_order: 100,
        is_active: catactive
      }
      try {
        await addCategory(newcat);
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "Unable to save category");
      }
    }
    setEditCat(undefined);
    setCatName("");
    setCatActive(true);
  }

  function handleCatNameChange(
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setCatName(toTitleCase(event.target.value));
  }


  return (
    <div className="container mx-auto">
      <div className="mx-2 flex items-end justify-center p-2 lg:p-5">
        <div className="flex flex-1 justify-center text-2xl">Categories</div>
        <div className="flex justify-end">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleAdd()}
          >
            Add
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <dialog id="editcat" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">{ isEdit ? 'Edit' : 'Add New' }</h3>
            <p className="py-4">{ isEdit ? 'Edit this Category' : 'Add new Category'}</p>
            <div className="modal-action">
              <form method="dialog">
                <input
                  type="text"
                  id="catname"
                  name="catname"
                  className="input w-full"
                  value={catname}
                  onChange={handleCatNameChange}
                />
                <div className="p-2">
                  <label className="label">
                    <input
                      type="checkbox"
                      checked={catactive}
                      onChange={ () => setCatActive(!catactive)}
                      className="checkbox"
                    />
                    active
                  </label>
                </div>
                {/* if there is a button in form, it will close the modal */}
                <div className="space-x-2">
                <button className="btn btn-secondary" onClick={() => doCancelEdit()}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={() => doSave()}>
                    {isEdit ? 'Update' : 'Save'}
                </button>
                </div>
              </form>
            </div>
          </div>
        </dialog>
        {error && (
          <p style={{ color: "red", fontWeight: "bold" }}>❌ {error}</p>
        )}
        <ul className="list bg-base-100 rounded-box shadow-md min-w-80">
          {[...categories].map((cat: ICategory) => (
            <li key={cat.id} className="list-row">
              <div className="list-col-grow">
                <div className="w-full">{cat.name}</div>
                <div>{cat.is_active ? "active" : "inactive"}</div>
              </div>
              <button
                onClick={() => handleEdit(cat)}
                className="btn btn-square btn-ghost"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
