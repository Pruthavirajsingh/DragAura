import { useNavigate } from 'react-router-dom'

export function useTransitionNavigate() {
  const navigate = useNavigate()

  return (path) => {
    document.body.classList.add('page-exiting')
    setTimeout(() => {
      document.body.classList.remove('page-exiting')
      navigate(path)
    }, 380)
  }
}

export function useTransitionBack(fallback = '/') {
  const navigate = useNavigate()

  return () => {
    document.body.classList.add('page-exiting')
    setTimeout(() => {
      document.body.classList.remove('page-exiting')
      if (window.history.length > 1) {
        navigate(-1)
      } else {
        navigate(fallback)
      }
    }, 380)
  }
}
