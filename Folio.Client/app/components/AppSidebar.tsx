import { Link, useLocation } from "react-router";

type MenuItem = {
    name: string,
    path: string,
    icon: string
};

const AppSidebar = () => {
    const location = useLocation();

    // add new menu items here, don't forget to register the path in main.tsx:
    const menuItems: MenuItem[] = [
      { name: "Home", path: "/", icon: "home" },
      { name: "Templates", path: "/templates", icon: "data_object" },
      { name: "Documents", path: "/documents", icon: "document_scanner" },
      { name: "Test API", path: "/test", icon: "business_messages" },
    ];

//   return (
//     <ul className="items-center h-full menu menu-md bg-base-200">
//         {menuItems.map((m, k) =>
//              <li key={k}>
//                  <Link to={m.path} className={m.path == location.pathname ? "tooltip tooltip-right menu-active" : "tooltip tooltip-right"} data-tip={m.name}>
//                      <span className="material-symbols">{m.icon}</span>
//                  </Link>
//              </li>)}
//     </ul>
//   )

    return (
        <div className='flex flex-col h-full bg-gray-100 pt-3 gap-2 w-12 items-center'>
            {
                menuItems.map((item) => {
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={"group relative flex items-center justify-center p-1 rounded-md hover:bg-gray-300 transition-colors " + (item.path == location.pathname ? 'bg-gray-300' : '')}
                        >
                            {/* Icon */}
                            <span className="material-symbols">{item.icon}</span>

                            {/* Tooltip on Hover */}
                            <span className="absolute left-full ml-2 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100 transition-all whitespace-nowrap z-10">
                                {item.name}
                            </span>
                        </Link>
                    )
                })
            }
        </div>
    )

}

export default AppSidebar;
