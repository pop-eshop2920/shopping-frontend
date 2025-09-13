interface TypographyProps {
  tag: "h1" | "h2" | "h3" | "h4" | "p" | "blockquote";
  children: React.ReactNode;
  className?: string;
}

export default function Typography({
  tag,
  children,
  className = "",
}: TypographyProps) {
  const styles = {
    h1: "scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance",
    h2: "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
    h3: "scroll-m-20 text-2xl font-semibold tracking-tight",
    h4: "scroll-m-20 text-xl font-semibold tracking-tight",
    p: "leading-7 [&:not(:first-child)]:mt-6",
    blockquote: "mt-6 border-l-2 pl-6 italic",
  };

  const Component = tag;
  return (
    <Component className={`${styles[tag]} ${className}`.trim()}>
      {children}
    </Component>
  );
}
