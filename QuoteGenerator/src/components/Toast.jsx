import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <CheckCircleOutlineIcon fontSize="small" />
      <span>{message}</span>
    </div>
  );
}