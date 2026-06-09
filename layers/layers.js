var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KuninganTimur_1 = new ol.format.GeoJSON();
var features_KuninganTimur_1 = format_KuninganTimur_1.readFeatures(json_KuninganTimur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KuninganTimur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KuninganTimur_1.addFeatures(features_KuninganTimur_1);
var lyr_KuninganTimur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KuninganTimur_1, 
                style: style_KuninganTimur_1,
                popuplayertitle: 'Kuningan Timur',
                interactive: true,
                title: '<img src="styles/legend/KuninganTimur_1.png" /> Kuningan Timur'
            });
var format_building_commercial_KuninganTimur_2 = new ol.format.GeoJSON();
var features_building_commercial_KuninganTimur_2 = format_building_commercial_KuninganTimur_2.readFeatures(json_building_commercial_KuninganTimur_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_commercial_KuninganTimur_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_commercial_KuninganTimur_2.addFeatures(features_building_commercial_KuninganTimur_2);
var lyr_building_commercial_KuninganTimur_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_commercial_KuninganTimur_2, 
                style: style_building_commercial_KuninganTimur_2,
                popuplayertitle: 'building_commercial_Kuningan Timur',
                interactive: true,
                title: '<img src="styles/legend/building_commercial_KuninganTimur_2.png" /> building_commercial_Kuningan Timur'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_KuninganTimur_1.setVisible(true);lyr_building_commercial_KuninganTimur_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_KuninganTimur_1,lyr_building_commercial_KuninganTimur_2];
lyr_KuninganTimur_1.set('fieldAliases', {'GID_4': 'GID_4', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'NAME_4': 'NAME_4', 'VARNAME_4': 'VARNAME_4', 'TYPE_4': 'TYPE_4', 'ENGTYPE_4': 'ENGTYPE_4', 'CC_4': 'CC_4', 'kpd': 'kpd', });
lyr_building_commercial_KuninganTimur_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'building:floor': 'building:floor', 'addr:block': 'addr:block', 'water_source': 'water_source', 'toilets:number': 'toilets:number', 'toilet:facilities': 'toilet:facilities', 'shelter_type': 'shelter_type', 'old_name': 'old_name', 'kitchen:facilities': 'kitchen:facilities', 'height': 'height', 'evacuation_center': 'evacuation_center', 'capacity:persons': 'capacity:persons', 'year_of_construction': 'year_of_construction', 'addr:district': 'addr:district', 'smoking': 'smoking', 'building:colour': 'building:colour', 'addr:province': 'addr:province', 'architect': 'architect', 'building:walls': 'building:walls', 'building:use': 'building:use', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'start_date': 'start_date', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'opening_hours': 'opening_hours', 'name': 'name', 'building:levels': 'building:levels', 'amenity': 'amenity', });
lyr_KuninganTimur_1.set('fieldImages', {'GID_4': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'NAME_4': 'TextEdit', 'VARNAME_4': 'TextEdit', 'TYPE_4': 'TextEdit', 'ENGTYPE_4': 'TextEdit', 'CC_4': 'TextEdit', 'kpd': 'TextEdit', });
lyr_building_commercial_KuninganTimur_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'building:floor': 'TextEdit', 'addr:block': 'TextEdit', 'water_source': 'TextEdit', 'toilets:number': 'TextEdit', 'toilet:facilities': 'TextEdit', 'shelter_type': 'TextEdit', 'old_name': 'TextEdit', 'kitchen:facilities': 'TextEdit', 'height': 'TextEdit', 'evacuation_center': 'TextEdit', 'capacity:persons': 'TextEdit', 'year_of_construction': 'TextEdit', 'addr:district': 'TextEdit', 'smoking': 'TextEdit', 'building:colour': 'TextEdit', 'addr:province': 'TextEdit', 'architect': 'TextEdit', 'building:walls': 'TextEdit', 'building:use': 'TextEdit', 'building:structure': 'TextEdit', 'building:roof': 'TextEdit', 'start_date': 'TextEdit', 'addr:street': 'TextEdit', 'addr:postcode': 'TextEdit', 'addr:housenumber': 'TextEdit', 'addr:city': 'TextEdit', 'opening_hours': 'TextEdit', 'name': 'TextEdit', 'building:levels': 'TextEdit', 'amenity': 'TextEdit', });
lyr_KuninganTimur_1.set('fieldLabels', {'GID_4': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'NAME_4': 'no label', 'VARNAME_4': 'no label', 'TYPE_4': 'no label', 'ENGTYPE_4': 'no label', 'CC_4': 'no label', 'kpd': 'no label', });
lyr_building_commercial_KuninganTimur_2.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - always visible', 'building': 'inline label - visible with data', 'wikipedia': 'no label', 'wikidata': 'no label', 'building:floor': 'no label', 'addr:block': 'no label', 'water_source': 'no label', 'toilets:number': 'no label', 'toilet:facilities': 'no label', 'shelter_type': 'no label', 'old_name': 'no label', 'kitchen:facilities': 'no label', 'height': 'no label', 'evacuation_center': 'no label', 'capacity:persons': 'no label', 'year_of_construction': 'no label', 'addr:district': 'no label', 'smoking': 'no label', 'building:colour': 'no label', 'addr:province': 'inline label - visible with data', 'architect': 'no label', 'building:walls': 'no label', 'building:use': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'start_date': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'opening_hours': 'no label', 'name': 'inline label - visible with data', 'building:levels': 'inline label - visible with data', 'amenity': 'no label', });
lyr_building_commercial_KuninganTimur_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});