import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

export default function AddOrganizationForm() {
  const {
    handleSubmit,
    register,
    reset,
    formState: { isValid, errors },
  } = useForm<FormValues>({ mode: "onChange", resolver: zodResolver(schema) });
  const { addOrganization, fetchOrganizations, organizationsLoading } =
    useStore();

  const handleCreate = async (data: FormValues) => {
    await addOrganization(data.name);
    reset();
    fetchOrganizations();
  };

  return (
    <form
      className="bg-dimmedblue text-warm-white p-2 rounded-md"
      onSubmit={handleSubmit(handleCreate)}
    >
      <FieldGroup>
        <FieldTitle>Добавить новую организацию</FieldTitle>
        <Field>
          <Label htmlFor="new-organization-name">Название</Label>
          <Input
            id="new-organization-name"
            className="bg-background text-accent-foreground"
            type={"text"}
            placeholder="Наименование"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </Field>
        <Button
          className={"cursor-pointer"}
          variant={"secondary"}
          disabled={!isValid || organizationsLoading}
          type={"submit"}
        >
          Добавить
        </Button>
      </FieldGroup>
    </form>
  );
}

const schema = z.object({
  name: z.string().nonempty("Обязательное поле"),
});

type FormValues = z.infer<typeof schema>;
