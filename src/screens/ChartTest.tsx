import React from 'react';
import {View, ScrollView, StyleSheet, Text} from 'react-native';
import {
  BarChart,
  LineChart,
  PieChart,
  PopulationPyramid,
  RadarChart,
} from 'react-native-gifted-charts';

const ChartTestScreen = () => {
  const barLineRadarData = [{value: 50}, {value: 80}, {value: 90}, {value: 70}];

  const barData = [
    {value: 50, frontColor: '#FF6384'},
    {value: 80, frontColor: '#36A2EB'},
    {value: 90, frontColor: '#FFCE56'},
    {value: 70, frontColor: '#4BC0C0'},
  ];

  const pieData = [
    {value: 50, color: '#FF6384'},
    {value: 30, color: '#36A2EB'},
    // {value: 20, color: '#FFCE56'},
  ];

  const populationData = [
    {
      left: 10,
      right: 12,
      leftBarColor: '#FF6384',
      rightBarColor: '#36A2EB',
    },
    {
      left: 9,
      right: 8,
      leftBarColor: '#FFCE56',
      rightBarColor: '#4BC0C0',
    },
  ];

  const radarData = [50, 80, 90, 70];

  const performanceValue = 80;
  const performanceData = [
    {value: performanceValue, color: '#4CAF50'},
    {value: 100 - performanceValue, color: '#E0E0E0'},
  ];
  const chartData = [
    {
      value: 50,
      label: 'kami',
      teacher: 'Mr. Kamran',
    },
    {
      value: 80,
      label: 'sami',
      teacher: 'Ms. Sara',
    },
    {
      value: 90,
      label: 'Chemistry',
      teacher: 'Mr. Adeel',
    },
    {
      value: 70,
      label: 'Biology',
      teacher: 'Ms. Ayesha',
    },
  ];
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Area Chart</Text>

      <LineChart
        areaChart
        data={chartData}
        yAxisColor="#888"
        xAxisColor="#888"
        color="#FF6384"
        startFillColor="#FF6384"
        endFillColor="#FFFFFF"
        startOpacity={0.7}
        endOpacity={0.2}
        yAxisTextStyle={{color: '#FF6384'}}
        xAxisLabelTextStyle={{color: '#888'}}
        xAxisLabelsVerticalShift={10}
        // showDataPoint
        // dataPointLabelComponent={(props: any) => {
        //   console.log('check data labelds::::', props);

        //   return <Text style={styles.dataPointLabel}>{props.teacher}</Text>;
        // }}
        spacing={60}
        xAxisLabelTexts={chartData.map(item => item.label)}
      />

      <Text style={styles.heading}>Vertical Bar Chart</Text>
      <BarChart
        data={barData}
        yAxisColor="yellow"
        xAxisColor="yellow"
        yAxisTextStyle={{color: 'red', fontSize: 12}}
      />

      <Text style={styles.heading}>Horizontal Bar Chart</Text>
      <BarChart
        data={barData}
        horizontal
        xAxisColor="green"
        yAxisColor="green"
        yAxisTextStyle={{color: 'green', fontSize: 12}}
      />

      <Text style={styles.heading}>Line Chart</Text>
      <LineChart
        data={barData}
        color="#36A2EB"
        yAxisColor="#888"
        xAxisColor="#888"
        yAxisTextStyle={{color: '#36A2EB'}}
      />

      <Text style={styles.heading}>Area Chart</Text>
      <LineChart
        data={barData}
        areaChart
        color="#FF6384"
        startFillColor="#FF6384"
        endFillColor="#FFFFFF"
        startOpacity={0.7}
        endOpacity={0.2}
        yAxisTextStyle={{color: '#FF6384'}}
        yAxisColor="#FF6384"
        xAxisColor="#FF6384"
      />

      <Text style={styles.heading}>Pie Chart</Text>
      <PieChart data={pieData} />

      <Text style={styles.heading}>Performance Donut Chart</Text>
      <PieChart
        data={performanceData}
        donut
        radius={100}
        innerRadius={60}
        centerLabelComponent={() => (
          <Text style={{fontSize: 22, fontWeight: 'bold', color: '#4CAF50'}}>
            {performanceValue}%
          </Text>
        )}
      />

      <Text style={styles.heading}>Population Pyramid</Text>
      <PopulationPyramid data={populationData} />

      <Text style={styles.heading}>Radar Chart</Text>
      <RadarChart
        data={radarData}
        labels={['Speed', 'Power', 'Agility', 'Stamina']}
        // showText
        // polygonColor="rgba(54, 162, 235, 0.4)"
        // scaleColor="#ccc"
        // strokeWidth={2}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 18,
    marginVertical: 10,
    fontWeight: 'bold',
  },

  teacherList: {
    marginTop: 10,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
  },
  teacherName: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  dataPointLabel: {
    fontSize: 12,
    color: '#333',
    position: 'absolute',
    bottom: -20,
    textAlign: 'center',
    width: 80,
  },
});

export default ChartTestScreen;
