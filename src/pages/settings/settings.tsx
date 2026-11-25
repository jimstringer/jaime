/* A menu for settings. This will be a place to view various settings. 
  Allow listings and editing categories, sources, and tags
*/

import { NavLink } from "react-router";

export function Settings() {

  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Settings</h1>
      <ul className='menu lg:menu-sm w-full mt-4 p-2'>
        <li><NavLink to="/settings/categories" className='btn btn-ghost'>Manage Categories</NavLink></li>
        <li><NavLink to="/settings/sources" className='btn btn-ghost'>Mangage Sources</NavLink></li>
        <li><NavLink to="/settings/tags" className='btn btn-ghost'>Manage Tags</NavLink></li>
        <li><NavLink to="rxdb-import" className='btn btn-ghost'>Rxdb Import</NavLink></li>
        <li><NavLink to="import" className='btn btn-ghost'>Import</NavLink></li>
        <li><NavLink to="export" className='btn btn-ghost'>Export</NavLink></li>
      </ul>
    </div>
  )
};

