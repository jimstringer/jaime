/* A menu for settings. This will be a place to view various settings. 
  Allow listings and editing categories, sources, and tags
*/
import { NavLink } from "react-router";

export function Settings() {

  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Settings</h1>
      <ul className='menu lg:menu-sm w-full mt-4 p-2'>
        <li className="p-2"><NavLink to="/settings/categories" className='btn'>Manage Categories</NavLink></li>
        <li className="p-2"><NavLink to="/settings/sources" className='btn'>Mangage Sources</NavLink></li>
        <li className="p-2"><NavLink to="/settings/tags" className='btn'>Manage Tags</NavLink></li>
        <li className="p-2"><NavLink to="/settings/themes" className='btn'>Manage Themes</NavLink></li>
        <li className="p-2"><NavLink to="/settings/export" className='btn'>Export</NavLink></li>
        <li className="p-2"><NavLink to="/settings/import" className='btn'>Import</NavLink></li>
        <li className="p-2"><NavLink to="/settings/install" className='btn'>Install Help</NavLink></li>
        <li className="p-2"><NavLink to="/settings/about" className='btn'>About</NavLink></li>
      </ul>
    </div>
  )
};