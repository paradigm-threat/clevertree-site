/**
 * Legacy mesh LiveChat stub — retired.
 * Mount Clevertree Chat dock / room instead of resurrecting /chat/ws LiveChat UI.
 */
import React from 'react'

export default function LiveChat() {
  return (
    <div
      className="fb-live-chat-host"
      data-relay-park-native="fb-live-chat"
      data-ct-retired="livechat"
    />
  )
}
