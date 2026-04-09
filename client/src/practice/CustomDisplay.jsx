import useCustom from "./useCustom";

function CustomDisplay() {
  const { data, loading } = useCustom(
    "https://jsonplaceholder.typicode.com/users",
  );

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>
          {user.name} :: {user.email}
        </li>
      ))}
    </ul>
  );
}

export default CustomDisplay;
