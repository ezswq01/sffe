export function DotValue(props) {
    const { cx, cy, stroke, payload, value } = props;
    return (
        <>
            <text
                x={cx}
                y={cy}
                dy={20}
                fill={stroke}
                fontSize={12}
                textAnchor="middle">
                {value}
            </text>
            <circle
                cx={cx}
                cy={cy}
                r={4}
                fill={stroke}
            />
        </>
    );
}
