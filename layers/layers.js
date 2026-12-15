var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIShadedRelief_1 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TutupanLahan_2 = new ol.format.GeoJSON();
var features_TutupanLahan_2 = format_TutupanLahan_2.readFeatures(json_TutupanLahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahan_2.addFeatures(features_TutupanLahan_2);
var lyr_TutupanLahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahan_2, 
                style: style_TutupanLahan_2,
                popuplayertitle: 'Tutupan Lahan',
                interactive: true,
    title: 'Tutupan Lahan<br />\
    <img src="styles/legend/TutupanLahan_2_0.png" /> Empang<br />\
    <img src="styles/legend/TutupanLahan_2_1.png" /> Hiutan<br />\
    <img src="styles/legend/TutupanLahan_2_2.png" /> hutan<br />\
    <img src="styles/legend/TutupanLahan_2_3.png" /> Hutan<br />\
    <img src="styles/legend/TutupanLahan_2_4.png" /> Kebbun<br />\
    <img src="styles/legend/TutupanLahan_2_5.png" /> kebun<br />\
    <img src="styles/legend/TutupanLahan_2_6.png" /> Kebun<br />\
    <img src="styles/legend/TutupanLahan_2_7.png" /> ladang<br />\
    <img src="styles/legend/TutupanLahan_2_8.png" /> Ladang<br />\
    <img src="styles/legend/TutupanLahan_2_9.png" /> Pasir<br />\
    <img src="styles/legend/TutupanLahan_2_10.png" /> Pemukimam<br />\
    <img src="styles/legend/TutupanLahan_2_11.png" /> Pemukiman<br />\
    <img src="styles/legend/TutupanLahan_2_12.png" /> permukiman<br />\
    <img src="styles/legend/TutupanLahan_2_13.png" /> Permukiman<br />\
    <img src="styles/legend/TutupanLahan_2_14.png" /> Pernukiman<br />\
    <img src="styles/legend/TutupanLahan_2_15.png" /> Tanah Kosong<br />\
    <img src="styles/legend/TutupanLahan_2_16.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_ESRIShadedRelief_1.setVisible(true);lyr_TutupanLahan_2.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_ESRIShadedRelief_1,lyr_TutupanLahan_2];
lyr_TutupanLahan_2.set('fieldAliases', {'id': 'id', 'TutupanLah': 'TutupanLah', 'NilaiCp': 'NilaiCp', });
lyr_TutupanLahan_2.set('fieldImages', {'id': 'TextEdit', 'TutupanLah': 'TextEdit', 'NilaiCp': 'TextEdit', });
lyr_TutupanLahan_2.set('fieldLabels', {'id': 'no label', 'TutupanLah': 'inline label - always visible', 'NilaiCp': 'no label', });
lyr_TutupanLahan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});