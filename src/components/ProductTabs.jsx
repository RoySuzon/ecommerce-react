import { useState } from 'react';

const ProductTabs = ({ specifications, description }) => {
  const [activeTab, setActiveTab] = useState('spec');

  const getTabClass = (tabName) => {
    return activeTab === tabName
      ? 'border-blue-500 text-blue-500'
      : 'border-transparent text-gray-600 hover:text-blue-500';
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-lg mb-8">
      <div className="flex border-b border-gray-200 mb-4">
        <button onClick={() => setActiveTab('spec')}
          className={`py-2 px-6 border-b-2 font-semibold focus:outline-none transition-colors duration-200 ${getTabClass('spec')}`}>
          Specification
        </button>
        <button onClick={() => setActiveTab('desc')}
          className={`py-2 px-6 border-b-2 font-semibold focus:outline-none transition-colors duration-200 ${getTabClass('desc')}`}>
          Description
        </button>
        <button onClick={() => setActiveTab('warranty')}
          className={`py-2 px-6 border-b-2 font-semibold focus:outline-none transition-colors duration-200 ${getTabClass('warranty')}`}>
          Warranty
        </button>
      </div>

      {activeTab === 'spec' && (
        <div>
          <table className="min-w-full table-auto text-sm text-gray-700">
            <tbody>
              {Object.entries(specifications).map(([key, value]) => (
                <tr key={key} className="border-b last:border-b-0">
                  <td className="p-3 font-semibold capitalize bg-gray-50">{key}</td>
                  <td className="p-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {activeTab === 'desc' && (
         <div className="p-4 text-gray-700 leading-relaxed">
            {description}
         </div>
      )}
       {activeTab === 'warranty' && (
         <div className="p-4 text-gray-700 leading-relaxed">
            This product comes with a 1-year manufacturer's warranty against defects. Please retain your proof of purchase for any warranty claims. For more details, refer to the warranty card included in the box.
         </div>
      )}
    </div>
  );
};

export default ProductTabs;