import useCardStore from '../cardStore'

const Notification = () => {
  const notification = useCardStore(state => state.notification)

  if (!notification) return null

  return (
    <div className='notification' style={{ color: notification.color || 'gray' }}>
      {notification.message}
    </div>
  )
}

export default Notification