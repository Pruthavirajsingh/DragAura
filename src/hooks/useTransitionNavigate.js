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
