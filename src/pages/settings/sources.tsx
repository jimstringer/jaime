// List all sources

//import { useLoaderData } from "react-router";
import type { ISource, ISourceFormData } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { addSource, db, updateSource } from "../../lib/dexie/db";
import { useState, type ChangeEvent } from "react";

export const Sources = () => {
  // Change from loader to useLiveQuery so we can edit on this page and see changes
  // const { sources } = useLoaderData() as { sources: ICategory[] };

  const [error, setError] = useState<string>("");
  const [editSource, setSource] = useState<ISource>();
  const [sname, setSourceName] = useState<string>("");
  const [active, setActive] = useState(true);
  const [isEdit, setIsEdit] = useState(true); //true for edit
  const [deleteId, setDeleteId] = useState<string>("");

  const sources = useLiveQuery(() => db.sources.orderBy("name").toArray());
  if (!sources) return null;

  async function handleDelete(source: ISource) {
    //we need to set the id to delete
    //first check if this source can be deleted

    try {
      const candelete = await db.incomes
        .where("source_id")
        .equals(source.id)
        .count();
      if (candelete > 0) {
        setError(
          `Can't delete! Please set inactive as source is used in ${candelete} incomes`,
        );
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
        return;
      }
      setDeleteId(source.id);
      document.querySelector<HTMLDialogElement>("#confirmdelete")?.showModal();
    } catch (error: unknown) {
      setError(
        error instanceof Error ? error.message : "Unable to delete source",
      );
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
    }
  }
  async function doDelete(): Promise<void> {
    try {
      await db.sources.delete(deleteId);
      setDeleteId("");
    } catch (error: unknown) {
      setError(
        error instanceof Error ? error.message : "Unable to delete source",
      );
      setDeleteId("");
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
    }
  }

  function doCancelDelete() {
    setDeleteId("");
  }

  function doCancelEdit(): void {
    setSource(undefined);
    setSourceName("");
    setActive(true);
    setError("");
  }

  function handleEdit(source: ISource): void {
    setError("");
    setIsEdit(true);
    setSource(source);
    setSourceName(source.name);
    setActive(source.is_active);
    document.querySelector<HTMLDialogElement>("#editsource")?.showModal();
  }
  function handleAdd(): void {
    setError("");
    setIsEdit(false);
    setSourceName("");
    document.querySelector<HTMLDialogElement>("#editsource")?.showModal();
  }

  async function doUpdate() {
    // first check source name > 1 character and unique
    setError("");
    if (sname && sname.length > 1) {
    } else {
      //name to short
      setError("Source name must be at least 2 characters");
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
      return;
    }
    const notunique =
      Array.isArray(sources) &&
      sources.some((s) => s.name.toLowerCase() === sname);
    if (notunique) {
      setError("Source name must be unique!");
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
      return;
    }

    if (isEdit && editSource) {
      const updates: ISourceFormData = {
        name: sname,
        sort_order: editSource.sort_order,
        is_active: active,
      };
      try {
        await updateSource(editSource.id, updates);
      } catch (error: unknown) {
        setError(
          error instanceof Error ? error.message : "Unable to save source",
        );
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
      }
    } else {
      // Add new source
      const snew: ISourceFormData = {
        name: sname,
        sort_order: 100, //we don't use this
        is_active: active,
      };
      try {
        await addSource(snew);
      } catch (error: unknown) {
        setError(
          error instanceof Error ? error.message : "Unable to add source",
        );
      document.querySelector<HTMLDialogElement>("#errordialog")?.showModal();
      }
    }
    setSource(undefined);
    setSourceName("");
  }

  function handleSourceNameChange(
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setSourceName(event.target.value.toUpperCase());
  }

  return (
    <div className="container mx-auto">
      <div className="mx-2 flex items-end justify-center p-2 lg:p-5">
        <div className="flex flex-1 justify-center text-2xl">Sources</div>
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
        <dialog id="errordialog" className="modal">
          <div className="modal-box bg-error">
            <h3 className="font-bold text-lg">Error!</h3>
            <p className="py-4 text-error-content">❌ {error}</p>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
        <dialog id="confirmdelete" className="modal">
          <div className="modal-box bg-warning text-warning-content">
            <h3 className="font-bold text-lg">Warning!</h3>
            <p className="py-4">Confirm Delete Source</p>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn" onClick={() => doCancelDelete()}>
                  Cancel
                </button>
                <button className="btn" onClick={() => doDelete()}>
                  Delete
                </button>
              </form>
            </div>
          </div>
        </dialog>
        <dialog id="editsource" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">{isEdit ? "Edit" : "Add"}</h3>
            <p className="py-4">
              {isEdit ? "Edit this Source" : "Add new source"}
            </p>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <input
                  type="text"
                  id="sourcename"
                  name="sourcename"
                  className="input w-full"
                  value={sname}
                  onChange={handleSourceNameChange}
                />
                <div className="p-2">
                  <label className="label">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => setActive(!active)}
                      className="checkbox"
                    />
                    active
                  </label>
                </div>
                <div className="space-x-2">
                  <button
                    className="btn btn-secondary"
                    onClick={() => doCancelEdit()}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => doUpdate()}
                  >
                    {isEdit ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </dialog>
        <ul className="list bg-base-100 rounded-box shadow-md">
          {[...sources].map((source: ISource) => (
            <li key={source.id} className="list-row">
              <div className="list-col-grow">
                <input
                  type="text"
                  id={source.name}
                  name={source.name}
                  className="input w-full"
                  value={source.name}
                  disabled={true}
                />
              </div>
              <button
                onClick={() => handleEdit(source)}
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
              <button
                onClick={() => handleDelete(source)}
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
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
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
