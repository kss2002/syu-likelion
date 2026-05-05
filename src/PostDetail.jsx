import { useParams } from 'react-router-dom';

export default function PostDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>{id}번 유저 페이지</h1>;
    </div>
  );
}
