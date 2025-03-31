// Create element with tag, props, and children
export function createElement(tag, props = {}, ...children) {
  const el = document.createElement(tag)

  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value)
    } else if (key === 'style') {
      Object.assign(el.style, value)
    } else {
      el.setAttribute(key, value)
    }
  }

  for (const child of children) {
    if (typeof child === 'string') {
      el.appendChild(document.createTextNode(child))
    } else if (child instanceof Node) {
      el.appendChild(child)
    }
  }

  return el
}

// Render an element into a container
export function render(component, container) {
  container.appendChild(component)
}
