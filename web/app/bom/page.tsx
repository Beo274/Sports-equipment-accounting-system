import BomTree from "../../components/bom/bom-tree";
import AddBom from "../../components/bom/forms/add-bom.form";

export default function BomPage() {
  return (
    <div className="h-full w-full flex flex-col gap-1 p-1">
      <h2 className="text-2xl bg-accent rounded-md p-1 font-bold text-warm-white">
        Спецификация
      </h2>
      <div className="min-h-0 flex-1 grid grid-cols-[1fr_max-content] gap-2">
        <section className="h-full border-accent">
          <BomTree />
        </section>
        <section>
          <AddBom />
        </section>
      </div>
    </div>
  );
}
