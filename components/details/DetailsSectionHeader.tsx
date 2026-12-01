export default function DetailsSectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="mt-1 font-oswald text-2xl font-bold uppercase  tracking-widest text-primary sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
