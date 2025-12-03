

      google.charts.load('current', {'packages':['corechart']});
      google.charts.setOnLoadCallback(drawVisualization);

      function drawVisualization() {
        // Some raw data (not necessarily accurate)
        var data = google.visualization.arrayToDataTable([
          ['Mês', 'Alunos', 'Professores', 'Registro', 'Presença', 'Faltas', 'Ganhos'],
          ['2004/05',  50,      12,         98,             33,           99,      65.9],
          ['2005/06',  70,      45,        67,             77,          42,      19],
          ['2006/07',  20,      75,        55,             44,           59,      63],
          ['2007/08',  60,      25,        39,             90,           91,      49],
          ['2008/09',  35,      38,         10,             29,          82,      75.7]
        ]);

        var options = {
          title : 'Desempenho da plantaforma de cursos online',
          vAxis: {title: 'Cups'},
          hAxis: {title: 'Mês'},
          seriesType: 'bars',
          series: {5: {type: 'line'}}
        };

        var chart = new google.visualization.ComboChart(document.getElementById('chart_div'));
        chart.draw(
          data, options);
      }
      
    