import Link from 'next/link';

const Home = () => {
  return (
    <div>
      <h1>Welcome to our App!</h1>
      <Link href="/signup">Sign Up</Link>
      <br />
      <Link href="/login">Log In</Link>
    </div>
  );
};

export default Home;
