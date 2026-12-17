import MainNav from "./MainNav";

function Sidebar() {
  return (
    <aside className="bg-gray-0 px-12 py-8 row-span-full flex flex-col gap-8">
      <div>Logo Here</div>
      <MainNav />
    </aside>
  );
}

export default Sidebar;
