import { LineChart, Line, PieChart, Pie, Cell, Tooltip, XAxis, YAxis } from "recharts";

export const BalanceChart = ({ data }) => {
  return (
    <LineChart width={400} height={250} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="amount" />
    </LineChart>
  );
};

export const CategoryPie = ({ data }) => {
  const colors = ["#8884d8", "#82ca9d", "#ffc658"];

  return (
    <PieChart width={300} height={250}>
      <Pie data={data} dataKey="value" nameKey="name" outerRadius={80}>
        {data.map((_, index) => (
          <Cell key={index} fill={colors[index % colors.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
};
