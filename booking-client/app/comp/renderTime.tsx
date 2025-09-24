export function RenderTime({ time }: any) {
    const date = new Date(`2000-01-01T${time}:00`);  // Append date for parsing
    const formattedDate = date.toLocaleTimeString('en-US', {
        hour: 'numeric',    // 1-12 format
        minute: '2-digit',  // e.g., 05
        hour12: true        // Enables AM/PM
    });
    return <div style={{ margin: '0 0.25rem' }}>{formattedDate}</div>
}