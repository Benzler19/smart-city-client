const accessMenu = ({ PERMISSIONS }) => {
  const menuItems = [];
  const menuprojectItems = [];

  const _checkPermission = (data) => {
    if (Array.isArray(PERMISSIONS)) {
      const permission = PERMISSIONS.find((item) => item.menu_name === data && item.permission_view === 1);
      return permission !== undefined;
    }
    return false;
  };
  // if (_checkPermission("home") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "Dashboard",
  //     icon: "pi pi-home",
  //     to: "/",
  //   });
  // }
  // if (_checkPermission("search") || true) {
  //     menuItems.push({
  //         tag: "NavItem",
  //         name: "Search",
  //         icon: "pi pi-search",
  //         to: "/project"
  //     })
  // }

  // if (_checkPermission("home") || true) {
  //     menuprojectItems.push({
  //         tag: "NavItem",
  //         name: "Smart Traffic",
  //         icon: "pi pi-home",
  //         to: "/smart-traffic"
  //     })
  // }

 
  if (_checkPermission("search") || true) {
    menuItems.push({
      tag: "NavItem",
      name: "Smart CCTV",
      icon: "pi pi-video",
      to: "/smart-ccoc",
    });
    if (_checkPermission("history") || true) {
        menuItems.push({
          tag: "NavItem",
          name: "กล้องออฟไลน์",
          icon: "pi pi-history",
          to: "/history-offline",
        });
      }
    return { menuprojectItems, menuItems };
  }
};

export default accessMenu;
