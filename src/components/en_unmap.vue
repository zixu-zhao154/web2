<template>
    <div class="university-map-container">
      <div id="map-chart" style="width: 100%; height: 1000px;"></div>
    </div>
  </template>
  
  <script>
  import * as echarts from 'echarts'
  
  export default {
    name: 'UniversityMap',
    data() {
      return {
        universities: [
          {
            name: 'Chinese Educational Mission',
            location: [116.32, 40.00],
            value: 90,
            category: 0,
            relationships: [
              { person: 'Yung Wing', relationship: 'architect', time: '1872-1875' }
            ]
          },
          {
            name: 'Tsinghua College (Tsinghua University)',
            location: [116.33, 40.01],
            value: 100,
            category: 0,
            relationships: [
              { person: 'Tong Kwo On', relationship: 'served as', time: '1911-1913' }
            ]
          },
          {
            name: 'Kwang Chau Public School, Shanghai',
            location: [121.47, 31.23],
            value: 75,
            category: 0,
            relationships: [
              { person: 'Tong King-sing', relationship: 'fund', time: '1872-1892' }
            ]
          },
          {
            name: 'The Chinese Polytechnic Institution and Reading Room (Gezhi Shanghai High School)',
            location: [121.48, 31.22],
            value: 85,
            category: 2,
            relationships: [
              { person: 'Tong King-sing', relationship: 'founded', time: '1874' },
              { person: 'Tong King-sing', relationship: 'served as', time: '1874-1885' },
              { person: 'Tong King-kwei', relationship: 'served as', time: '1877-1892' }
            ]
          },
          {
            name: 'Shanghai Telegraph School',
            location: [121.49, 31.24],
            value: 70,
            category: 0,
            relationships: [
              { person: 'Tong King-sing', relationship: 'fund', time: '1882-1892' }
            ]
          },
          {
            name: 'Imperial Tientsin University (Tianjin University)',
            location: [117.17, 39.08],
            value: 90,
            category: 0,
            relationships: [
              { person: 'Tang Shao-yi', relationship: 'served as', time: '1902-1903' },
              { person: 'Liang Ju-hao', relationship: 'served as', time: '1907-1908' }
            ]
          },
          {
            name: 'Shantung Imperial University (Shandong University)',
            location: [117.05, 36.67],
            value: 85,
            category: 0,
            relationships: [
              { person: 'Tang Shao-yi', relationship: 'served as', time: '1901-1902' }
            ]
          },
          {
            name: 'Fudan Public School (Fudan University)',
            location: [121.51, 31.30],
            value: 95,
            category: 0,
            relationships: [
              { person: 'Tang Shao-yi', relationship: 'served as', time: '1913-1930' }
            ]
          },
          {
            name: 'Tangshan Engineering College (Southwest Jiaotong University)',
            location: [118.18, 39.63],
            value: 85,
            category: 0,
            relationships: [
              { person: 'Liang Ju-hao', relationship: 'served as', time: '1902-1905' }
            ]
          },
          {
            name: 'Kwangtung Provincial Agricultural Experiment Station (South China Agricultural University)',
            location: [113.35, 23.15],
            value: 80,
            category: 0,
            relationships: [
              { person: 'Tang Yu-heng', relationship: 'founded', time: '1909' },
              { person: 'Tang Yu-heng', relationship: 'served as', time: '1909-1912' }
            ]
          },
          {
            name: 'National Kwangtung University (Sun Yat-sen University)',
            location: [113.29, 23.13],
            value: 95,
            category: 0,
            relationships: [
              { person: 'Sun Yat-sen', relationship: 'founded', time: '1924' }
            ]
          },
          {
            name: 'Whampoa Military Academy',
            location: [113.45, 23.10],
            value: 92,
            category: 3,
            relationships: [
              { person: 'Sun Yat-sen', relationship: 'founded', time: '1924' }
            ]
          },
          {
            name: 'Christian College, Canton (Lingnan University)',
            location: [113.26, 23.12],
            value: 78,
            category: 0,
            relationships: [
              { person: 'Chung Wing-kwong', relationship: 'taught at', time: '1899-1908' }
            ]
          },
          {
            name: 'Lingnan College (Lingnan University)',
            location: [113.27, 23.13],
            value: 80,
            category: 0,
            relationships: [
              { person: 'Chung Wing-kwong', relationship: 'served as', time: '1909-1937' }
            ]
          },
          {
            name: 'Lingnan Agricultural College (South China Agricultural University)',
            location: [113.34, 23.14],
            value: 75,
            category: 0,
            relationships: [
              { person: 'Chung Wing-kwong', relationship: 'served as', time: '1921-1928' }
            ]
          },
          {
            name: 'Huachung University (Central China Normal University)',
            location: [114.37, 30.52],
            value: 85,
            category: 0,
            relationships: [
              { person: 'Wei Chou-min', relationship: 'served as', time: '1924-1951' }
            ]
          },
          {
            name: 'Peking University',
            location: [116.31, 39.99],
            value: 95,
            category: 0,
            relationships: [
              { person: 'Siao Yu-mei', relationship: 'taught at', time: '1920' }
            ]
          },
          {
            name: 'National Conservatory of Music (Shanghai Conservatory of Music)',
            location: [121.47, 31.23],
            value: 82,
            category: 1,
            relationships: [
              { person: 'Siao Yu-mei', relationship: 'founded', time: '1928' },
              { person: 'Siao Yu-mei', relationship: 'served as', time: '1928-1940' }
            ]
          }
        ],
        professors: [
          {
            name: 'Yung Wing',
            color: '#FF6B6B',
            universities: [
              { name: 'Chinese Educational Mission', location: [116.32, 40.00], tenure: '1872-1875' }
            ]
          },
          {
            name: 'Tong King-sing',
            color: '#4ECDC4',
            universities: [
              { name: 'Kwang Chau Public School, Shanghai', location: [121.47, 31.23], tenure: '1872-1892' },
              { name: 'The Chinese Polytechnic Institution and Reading Room (Gezhi Shanghai High School)', location: [121.48, 31.22], tenure: '1874-1885' },
              { name: 'Shanghai Telegraph School', location: [121.49, 31.24], tenure: '1882-1892' }
            ]
          },
          {
            name: 'Tong King-kwei',
            color: '#45B7D1',
            universities: [
              { name: 'The Chinese Polytechnic Institution and Reading Room (Gezhi Shanghai High School)', location: [121.48, 31.22], tenure: '1877-1892' }
            ]
          },
          {
            name: 'Tang Shao-yi',
            color: '#96CEB4',
            universities: [
              { name: 'Shantung Imperial University (Shandong University)', location: [117.05, 36.67], tenure: '1901-1902' },
              { name: 'Imperial Tientsin University (Tianjin University)', location: [117.17, 39.08], tenure: '1902-1903' },
              { name: 'Fudan Public School (Fudan University)', location: [121.51, 31.30], tenure: '1913-1930' }
            ]
          },
          {
            name: 'Liang Ju-hao',
            color: '#FFEEAD',
            universities: [
              { name: 'Tangshan Engineering College (Southwest Jiaotong University)', location: [118.18, 39.63], tenure: '1902-1905' },
              { name: 'Imperial Tientsin University (Tianjin University)', location: [117.17, 39.08], tenure: '1907-1908' }
            ]
          },
          {
            name: 'Tang Yu-heng',
            color: '#D4A5A5',
            universities: [
              { name: 'Kwangtung Provincial Agricultural Experiment Station (South China Agricultural University)', location: [113.35, 23.15], tenure: '1909-1912' }
            ]
          },
          {
            name: 'Tong Kwo On',
            color: '#9B59B6',
            universities: [
              { name: 'Tsinghua College (Tsinghua University)', location: [116.33, 40.01], tenure: '1911-1913' }
            ]
          },
          {
            name: 'Sun Yat-sen',
            color: '#3498DB',
            universities: [
              { name: 'National Kwangtung University (Sun Yat-sen University)', location: [113.29, 23.13], tenure: '1924' },
              { name: 'Whampoa Military Academy', location: [113.45, 23.10], tenure: '1924' }
            ]
          },
          {
            name: 'Chung Wing-kwong',
            color: '#2ECC71',
            universities: [
              { name: 'Christian College, Canton (Lingnan University)', location: [113.26, 23.12], tenure: '1899-1908' },
              { name: 'Lingnan College (Lingnan University)', location: [113.27, 23.13], tenure: '1909-1937' },
              { name: 'Lingnan Agricultural College (South China Agricultural University)', location: [113.34, 23.14], tenure: '1921-1928' }
            ]
          },
          {
            name: 'Wei Chou-min',
            color: '#F1C40F',
            universities: [
              { name: 'Huachung University (Central China Normal University)', location: [114.37, 30.52], tenure: '1924-1951' }
            ]
          },
          {
            name: 'Siao Yu-mei',
            color: '#E74C3C',
            universities: [
              { name: 'Peking University', location: [116.31, 39.99], tenure: '1920' },
              { name: 'National Conservatory of Music (Shanghai Conservatory of Music)', location: [121.47, 31.23], tenure: '1928-1940' }
            ]
          }
        ]
      }
    },
    mounted() {
      this.loadMap()
    },
    methods: {
      async loadMap() {
        try {
          // 使用 import 动态加载 JSON 文件
          const chinaMap = await import('@/assets/china_map.json');
          echarts.registerMap('china', chinaMap.default);
          this.initMapChart();
        } catch (error) {
          console.error('Failed to load map data:', error);
        }
      },
      initMapChart() {
        const mapChart = echarts.init(document.getElementById('map-chart'))
  
        // 定义Zoom in区域
        const bubbleRegions = [
          {
            name: 'Beijing area',
            center: [116.32, 39.95],
            radius: 80, // 较小的气泡
            direction: 'rightBottom', // 向右下方引出，偏30度
            schools: this.universities.filter(u =>
              u.location[0] > 116 && u.location[0] < 117 &&
              u.location[1] > 39.5 && u.location[1] < 40.5
            )
          },
          {
            name: 'Shanghai area',
            center: [121.48, 31.25],
            radius: 100, // 中等大小的气泡
            direction: 'right', // 向右侧引出
            schools: this.universities.filter(u =>
              u.location[0] > 121 && u.location[0] < 122 &&
              u.location[1] > 31 && u.location[1] < 32
            )
          },
          {
            name: 'Guangzhou area',
            center: [113.35, 23.13],
            radius: 90, // 减小气泡大小
            direction: 'topRight', // 向右上方引出，减少距离
            schools: this.universities.filter(u =>
              u.location[0] > 113 && u.location[0] < 114 &&
              u.location[1] > 23 && u.location[1] < 24
            )
          }
        ]
  
        // 为气泡区域内的学校计算新的位置
        bubbleRegions.forEach(region => {
          // 根据学校数量计算分布角度
          const schoolCount = region.schools.length
          region.schools.forEach((school, index) => {
            // 计算角度和距离，使学校均匀分布在圆形区域内
            const angle = (index / schoolCount) * Math.PI * 2
            const distance = region.radius * 0.6 // 距离中心的半径
  
            // 计算新的相对坐标
            school.relativePos = {
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance
            }
          })
        })
  
  
        // 创建学校与教授的映射关系
        const schoolProfessorsMap = new Map()
        this.universities.forEach(uni => {
          schoolProfessorsMap.set(uni.name, [])
        })
  
        this.professors.forEach(professor => {
          professor.universities.forEach(uni => {
            const professors = schoolProfessorsMap.get(uni.name) || []
            professors.push({
              name: professor.name,
              tenure: uni.tenure
            })
            schoolProfessorsMap.set(uni.name, professors)
          })
        })
  
        // 筛选出在两个或以上学校Taught的教授
        const multiSchoolProfessors = this.professors.filter(p => p.universities.length >= 2)
  
        // 生成教授轨迹连线数据，使用原始坐标
        const generateProfessorLines = (professor) => {
          const lines = [];
          for (let i = 0; i < professor.universities.length - 1; i++) {
            const fromUni = professor.universities[i];
            const toUni = professor.universities[i + 1];
  
            lines.push({
              name: professor.name,
              fromUni: fromUni,
              toUni: toUni,
              coords: [fromUni.location, toUni.location]
            });
          }
          return lines;
        };
  
        const option = {
          backgroundColor: '#f5f5f5',
  
          tooltip: {
            trigger: 'item',
            formatter: (params) => {
  
              if (!(params.data != null)) {
                return params.name || '';
              }
              console.log('params', params)
              // 处理连线数据
              if (params.componentSubType === 'lines') {
                const lineData = params.data
                if (lineData && lineData.fromUni && lineData.toUni) {
                  return `${lineData.name}<br/>
                         ${lineData.fromUni.name} (${lineData.fromUni.tenure})<br/>
                         ↓<br/>
                         ${lineData.toUni.name} (${lineData.toUni.tenure})`
                }
              }
  
              // 处理气泡区域的自定义元素
              if (params.seriesName === "Zoom in") {
                const regionIndex = params.dataIndex;
                // console.log('dataIndex',params.dataIndex)
                if (regionIndex !== undefined && bubbleRegions[regionIndex]) {
                  const region = bubbleRegions[regionIndex];
                  let html = `<div style="font-weight:bold;margin-bottom:5px;">${region.name}</div>`;
                  region.schools.forEach(school => {
                    html += `<div style="margin-top:5px;"><b>${school.name}</b>: Influence ${school.value}</div>`;
                  });
                  return html;
                }
                return params.name || '';
              }
  
              // 处理普通学校点
              if (params.seriesName === 'Distribution of universities') {
                const schoolName = params.data.name;
  
                let html = `<div style="font-weight:bold;margin-bottom:5px;">${schoolName}</div>`;
  
                // 根据表格数据显示人物与学校的关系
                const relationships = params.data.relationships || [];
                if (relationships.length > 0) {
                  relationships.forEach(rel => {
                    html += `<div>${rel.person}${rel.relationship}(${rel.time})</div>`;
                  });
                }
  
                return html;
              }
  
  
              return params.name || '';
            }
          },
          legend: {
            type: 'scroll',
            orient: 'vertical',
            right: 10,
            top: 60,
            bottom: 20,
            data: [
              {
                name: 'Distribution of universities',
                icon: 'circle'
              },
              {
                name: 'Zoom in',
                icon: 'circle'
              }
            ].concat(
              multiSchoolProfessors.map(p => ({
                name: p.name,
                icon: 'rect'
              }))
            ),
            textStyle: {
              color: '#333'
            },
            selected: {
              'Distribution of universities': true,
              'Zoom in': true,
              ...multiSchoolProfessors.reduce((acc, prof) => {
                acc[prof.name] = true;
                return acc;
              }, {})
            },
            formatter: function (name) {
              if (name === 'Distribution of universities' || name === 'Zoom in') {
                return name;
              }
              return name;
            }
          },
          visualMap: {
            type: 'continuous',
            min: 60,
            max: 100,
            text: ['High influence', 'Low influence'],
            inRange: {
              color: ['#d94e5d', '#eac736', '#50a3ba'].reverse()
            },
            calculable: true,
            dimension: 2,
            orient: 'vertical',
            right: 30,
            top: 'center',
            textStyle: {
              color: '#333'
            },
            seriesIndex: 0
          },
          geo: {
            map: 'china',
            roam: true,
            scaleLimit: {
              min: 1,
              max: 10
            },
            center: [116.37, 32.52], // 设置中心点为Huachung University (now Central China Normal University)的位置
            zoom: 3, // 调整缩放级别，根据需要进行调整
            itemStyle: {
              areaColor: '#F6D9D9',
              borderColor: '#345e8e',
              borderWidth: 2
            },
            emphasis: {
              itemStyle: {
                areaColor: '#f5f5f5'
              }
            },
            silent: true
          },
          series: [
            {
              name: 'Distribution of universities',
              type: 'scatter',
              coordinateSystem: 'geo',
              data: this.universities.map(u => ({
                name: u.name,
                value: [...u.location, u.value],
                category: u.category,
                relationships: u.relationships || []
              })),
              symbolSize: (val) => val[2] / 6,
              itemStyle: {
                borderColor: '#fff',
                borderWidth: 1
              },
              label: {
                show: true,
                position: 'left',
                formatter: '{b}',
                fontSize: 15,
                color:'#2B00FF',
                backgroundColor: 'rgba(255,255,255,0.7)',
                padding: [3, 5],
                borderRadius: 3,
                distance: 5
              },
              emphasis: {
                label: {
                  show: true,
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  borderColor: '#555',
                  borderWidth: 1
                },
                itemStyle: {
                  shadowBlur: 10,
                  shadowColor: 'rgba(0,0,0,0.3)'
                }
              },
              zlevel: 1
            },
            {
              name: 'Zoom in',
              type: 'custom',
              coordinateSystem: 'geo',
              renderItem: (params, api) => {
                const region = bubbleRegions[params.dataIndex]
                const coord = api.coord(region.center)
                const radius = region.radius
  
                // 计算引导线的位置
                let guideLineStart = [coord[0], coord[1]];
                let guideLineEnd = [...guideLineStart];
                let bubbleCenter = [...guideLineStart];
  
                // 根据方向设置引导线和气泡位置
                const offset = radius * 1.2; // 减小偏移距离
                switch (region.direction) {
                  case 'rightBottom':
                    // 向右下方偏移
                    guideLineEnd[0] += offset;
                    bubbleCenter[0] = guideLineEnd[0] + radius * 0.3;
                    break;
                  case 'right':
                    guideLineEnd[0] += offset;
                    bubbleCenter[0] = guideLineEnd[0] + radius * 0.3;
                    break;
                  case 'topRight':
                    // 向右上方引出，减少距离
                    guideLineEnd[0] += offset * 0.5;
                    guideLineEnd[1] -= offset * 0.5;
                    bubbleCenter[0] = guideLineEnd[0] + radius * 0.2;
                    bubbleCenter[1] = guideLineEnd[1] - radius * 0.2;
                    break;
                }
  
                return {
                  type: 'group',
                  children: [
                    // 引导线
                    {
                      type: 'line',
                      shape: {
                        x1: guideLineStart[0],
                        y1: guideLineStart[1],
                        x2: guideLineEnd[0],
                        y2: guideLineEnd[1]
                      },
                      style: {
                        stroke: '#333',
                        lineWidth: 2,
                        lineDash: [5, 5]
                      }
                    },
                    // 气泡边框
                    {
                      type: 'circle',
                      shape: {
                        cx: bubbleCenter[0],
                        cy: bubbleCenter[1],
                        r: radius
                      },
                      
                      style: {
                        
                        fill: 'rgba(255, 255, 255, 0.9)',
                        stroke: '#333',
                        lineWidth: 2,
                        shadowBlur: 15,
                        shadowColor: 'rgba(0,0,0,0.3)',
                        shadowOffsetX: 3,
                        shadowOffsetY: 3
                      }
                    },
                    // 气泡标题
                    {
                      type: 'text',
                      style: {
                        text: region.name,
                        x: bubbleCenter[0],
                        y: bubbleCenter[1] - radius - 20, // 将文本位置设置在气泡上方
                        textAlign: 'center',
                        textVerticalAlign: 'middle',
                        fontSize: 16,
                        fontWeight: 'bold',
                        fill: '#333',
                       
                      }
                    },
                    // 气泡内的热力点
                    ...region.schools.map(school => {
                      // 使用预先计算的相对位置
                      const relX = bubbleCenter[0] + school.relativePos.x;
                      const relY = bubbleCenter[1] + school.relativePos.y;
  
                      // 使用直接的颜色映射，根据Influence值选择颜色
                      let pointColor;
                      if (school.value >= 90) {
                        pointColor = '#d94e5d'; // 红色 - 最高Influence
                      } else if (school.value >= 80) {
                        pointColor = '#e67c51'; // 橙红色
                      } else if (school.value >= 70) {
                        pointColor = '#eac736'; // 黄色
                      } else {
                        pointColor = '#50a3ba'; // 蓝色 - 最低Influence
                      }
  
                      return {
                        type: 'group',
                        children: [
                          // 热力点
                          {
                            type: 'circle',
                            shape: {
                              cx: relX,
                              cy: relY,
                              r: school.value / 6
                            },
                            
                            style: {
                              fill: pointColor,
                              shadowBlur: 10,
                              shadowColor: 'rgba(0,0,0,0.3)',
                              scale: [2, 4]
                            }
                          },
                          // 学校名称
                          {
                            type: 'text',
                            style: {
                              text: school.name,
                              scale: [2, 4],
                              x: relX,
                              y: relY - school.value / 5 - 5,
                              textAlign: 'center',
                              textVerticalAlign: 'bottom',
                              fontSize: 12,
                              fontWeight: 'normal',
                              fill: '#333',
                              backgroundColor: 'rgba(255,255,255,0.8)',
                              padding: [3, 5],
                              borderRadius: 3
                            },
                            
                          }
                        ]
                      }
                    })
                  ]
                }
              },
  
              data: bubbleRegions.map((_, index) => index),
              zlevel: 2
            },
            // 为每个教授创建单独的线系列
            ...multiSchoolProfessors.map(professor => ({
              name: professor.name,
              type: 'lines',
              coordinateSystem: 'geo',
              data: generateProfessorLines(professor),
              effect: {
                show: true,
                period: 6,
                trailLength: 0.5,
                symbol: 'arrow',
                symbolSize: 6
              },
              lineStyle: {
                color: professor.color,
                opacity: 0.8,
                width: 2,
                curveness: 0.3
              },
              zlevel: 3
            }))
          ]
        }
  
        mapChart.setOption(option)
  
        window.addEventListener('resize', () => {
          mapChart.resize()
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .university-map-container {
    padding: 10px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  }
  </style>