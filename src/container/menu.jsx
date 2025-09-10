import * as translater from "./translater"

const accessMenu = ({ PERMISSIONS }) => {
  const menuItems = []
  const language = localStorage.getItem("language") || "th"
  const _checkPermission = (data) => {
    if (Array.isArray(PERMISSIONS)) {
      const permission = PERMISSIONS.find(
        (item) =>
          item.menu_name_en === data &&
          item.permission_view === 1 &&
          item.menu_system === "12"
      );
      return permission !== undefined;
    }
    return false;
  };

  if (_checkPermission("home") || true) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/home_w.png",
      imgWhite: "/image/home_b.png",
      alt: translater.layout[0].sideBar[language].home,
      altEng: "",
      to: "/",
    })
  }
  if (_checkPermission("member")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/add-friend-b.png",
      imgWhite: "/image/add-friend-w.png",
      altEng: "member",
      alt: translater.layout[0].sideBar[language].member,
      to: "/member",
    })
  }
  if (_checkPermission("borrow")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/return-book-b.png",
      imgWhite: "/image/return-book-w.png",
      altEng: "borrow",
      alt: translater.layout[0].sideBar[language].borrow,
      to: "/borrow",
    })
  }
  if (_checkPermission("borrow-list")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/list-b.png",
      imgWhite: "/image/list-w.png",
      altEng: "borrow-list",
      alt: translater.layout[0].sideBar[language].borrowList,
      to: "/borrow-list",
    })
  }


  if (_checkPermission("book")) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/book-w.png",
      imgBlack: "/image/book-b.png",
      altEng: "book",
      alt: translater.layout[0].sideBar[language].bookList,
      to: "/book",
    })
  }
  if (_checkPermission("e-learning")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/open-book2-b.png",
      imgWhite: "/image/open-book2-w.png",
      altEng: "e-learning",
      alt: translater.layout[0].sideBar[language].eLearning,
      to: "/e-learning",
    })
  }

  // ----------------------------------------------------- 12 -----------------------------------------------
  if (_checkPermission("book-case")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/new-book-b.png",
      imgWhite: "/image/new-book-w.png",
      altEng: "book-case",
      alt: translater.layout[0].sideBar[language].bookCase,
      to: "/book-case",
    })
  }

  if (_checkPermission("book-all")) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/home-open-w-book.png",
      imgBlack: "/image/home-open-book.png",
      altEng: "book-all",
      alt: translater.layout[0].sideBar[language].bookAll,
      to: "/book-all",
    })
  }

  if (_checkPermission("case")) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/bookshelf-w.png",
      imgBlack: "/image/bookshelf-b.png",
      altEng: "case",
      alt: translater.layout[0].sideBar[language].case,
      to: "/case",
    })
  }

  if (_checkPermission("reference")) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/list-b.png",
      imgWhite: "/image/list-w.png",
      altEng: "reference",
      alt: translater.layout[0].sideBar[language].reference,
      to: "/reference",
    })
  }

  if (_checkPermission("report-barcode")) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/label-w.png",
      imgBlack: "/image/label-b.png",
      altEng: "report-barcode",
      alt: translater.layout[0].sideBar[language].reportBarcode,
      to: "/report-barcode",
    })
  }

  // ----------------------------------------------------- 12 -----------------------------------------------

  if (_checkPermission("user")|| true) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/user_white.png",
      imgWhite: "/image/user-normal-w.png",
      altEng: "permission",
      alt: translater.layout[0].sideBar[language].userType,
      to: "/permission",
    })
  }
  return menuItems
}

export default accessMenu
