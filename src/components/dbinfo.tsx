
export function DbInfo({ dbinfo }: { dbinfo: { name: string; tables: { name: string; count: number; primKey: string }[] } | null }) {
  if (!dbinfo) {
    return null;
  }
  return (
    <div className='mt-4'>
      <h2 className='text-xl font-bold'>Database Info</h2>
      <table className='table-auto border-collapse border border-gray-300 mt-2'>
        <thead>
          <tr>
            <th className='border border-gray-300 px-4 py-2'>Table Name</th>
            <th className='border border-gray-300 px-4 py-2'>Primary Key</th>
            <th className='border border-gray-300 px-4 py-2'>Row Count</th>
          </tr>
        </thead>
        <tbody>
          {dbinfo.tables.map(({ name, count, primKey }) => (
            <tr key={name}>
              <td className='border border-gray-300 px-4 py-2'>{name}</td>
              <td className='border border-gray-300 px-4 py-2'>{primKey}</td>
              <td className='border border-gray-300 px-4 py-2'>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 