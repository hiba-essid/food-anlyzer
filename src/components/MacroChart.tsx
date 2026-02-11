import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface MacroChartProps {
  data: { name: string; value: number; color: string }[];
  calories: number;
}

// Workaround for recharts types issue with React 18
const PieChart_ = PieChart as any;
const Pie_ = Pie as any;
const Tooltip_ = Tooltip as any;

export function MacroChart({ data, calories }: MacroChartProps) {
  // Filter out zeros
  const chartData = data.filter((d) => d.value > 0);
  const totalGrams = chartData.reduce((sum, d) => sum + d.value, 0);

  if (totalGrams === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
        No macronutrient data available
      </div>
    );
  }

  return (
    <div className="relative mx-auto h-52 w-52">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart_>
          <Pie_
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
            strokeWidth={0}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie_>
          <Tooltip_
            formatter={(value: number, name: string) => [
              `${value}g (${Math.round((value / totalGrams) * 100)}%)`,
              name,
            ]}
            contentStyle={{
              borderRadius: "8px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              fontSize: "12px",
            }}
          />
        </PieChart_>
      </ResponsiveContainer>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-2xl font-bold">{calories}</p>
        <p className="text-xs text-muted-foreground">kcal</p>
      </div>
    </div>
  );
}
