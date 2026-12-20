import { RotateCcw } from 'lucide-react'
import Button from './Button.jsx'

export default function RetryButton({ onClick, children }) {
  return <Button type="button" variant="outline" onClick={onClick}><RotateCcw size={17}/>{children}</Button>
}
