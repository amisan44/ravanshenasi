export default async function TestPage({ params }) {
  // If params is a Promise, await it
  const resolvedParams = await params;
  console.log('params in test:', resolvedParams);
  return <div>Test ID: {resolvedParams.id}</div>;
}