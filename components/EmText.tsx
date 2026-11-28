export function EmText({ text }: { text: string }) {
  const [lead, accent] = text.split('|');
  return (
    <>
      {lead}
      {accent ? <em>{accent}</em> : null}
    </>
  );
}
