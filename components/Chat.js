export function Chat({ nickname }) {
  const wrapper = document.createElement('div')
  wrapper.className = 'chat'

  const messages = document.createElement('div')
  messages.className = 'chat-messages'

  const input = document.createElement('input')
  input.placeholder = 'Type a message...'
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      // WebSocket send message logic will go here
      const msg = document.createElement('div')
      msg.textContent = `${nickname}: ${input.value}`
      messages.appendChild(msg)
      input.value = ''
    }
  })

  wrapper.append(messages, input)
  return wrapper
}
