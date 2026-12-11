export default async function Page() {
    return (
        <div className="flex flex-1 flex-col gap-4">
            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="aspect-video rounded-xl bg-muted/50">
                    <div className="rounded-xl bg-muted/50 p-6">
                        <h2 className="mb-4 text-lg font-semibold">New order</h2>
                    </div>
                </div>
                <div className="aspect-video rounded-xl bg-muted/50"></div>
                <div className="aspect-video rounded-xl bg-muted/50" />
            </div>
            <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
    )
}
