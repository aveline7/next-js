import { createElement } from "react";

function Header() {
  return createElement(
    "header",
    null,
    createElement(
      "nav",
      { "aria-label": "Main navigation" },
      createElement(
        "ul",
        null,
        createElement("li", null, "Menu"),
        createElement("li", null, "About Us"),
        createElement("li", null, "Log In")
      )
    )
  );
}

export default Header;