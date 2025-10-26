export default async function ProblemPage({ params }: { params: Promise<{ prob: string }> }) {
    const { prob } = await params;
  
    try {
      const { default: Description } = await import(`../components/prob${prob}/description`);
      const { default: Component } = await import(`../components/prob${prob}/prob${prob}`);
      return (
        <div>
            <Description />
            <Component />
        </div>
      )
    } catch {
      return <div>Not found: {prob}</div>;
    }
  }