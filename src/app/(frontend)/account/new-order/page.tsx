export default async function Page() {
    return (
        <>
            <h2 className="mb-4 text-lg font-semibold">New order</h2>
            <div className="flex flex-1 flex-col gap-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-2">
                    <div className="aspect-video rounded-xl bg-muted/50"></div>
                    <div className="aspect-video rounded-xl bg-muted/50"></div>
                    <div className="aspect-video rounded-xl bg-muted/50"></div>
                    <div className="aspect-video rounded-xl bg-muted/50"></div>
                </div>
            </div>
        </>
    )
}
