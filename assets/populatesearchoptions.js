var fieldsText = '{ "fields" : [' +
'{ "id":"searchHZTC" , "default":"true", "radio": false, "ph" : "漢字"},' +
'{ "id":"searchHZSC" , "default":"true", "radio": false, "ph" : "汉字"},' +
'{ "id":"searchAlphaEN" , "default":"true", "radio": false, "ph" : "English"},' +
'{ "id":"searchAlphaJP" , "default":"true", "radio": false, "ph" : "jyut6ping3"},' +
'{ "id":"searchAlphaYL" , "default":"false", "radio": false, "ph" : "ye4lou5"},' +
'{ "id":"searchAlphaPY" , "default":"true", "radio": false, "ph" : "pin1yin1"},' +
'{ "id":"toneColorHZ" , "default":"false", "radio": false },' +
'{ "id":"toneColorYY" , "default":"false", "radio": false },' +
'{ "id":"charDisplay" , "default":"ts", "radio": true },' +
'{ "id":"cantoDisplay" , "default":"jp", "radio": true },' +
'{ "id":"mandDisplay" , "default":"py", "radio": true } ]}';
    	var fieldsObj = JSON.parse(fieldsText);
	var fieldsArray = fieldsObj["fields"];
		
	function populate() {
		var placeholder = "";
	
		fieldsArray.forEach(
			function populateField(field) { 
				var fieldID = field["id"];
				var fieldValue = field["default"];
				var cookieValue = Cookies.get(fieldID);
				if (typeof cookieValue !== 'undefined') {
					fieldValue = cookieValue;
				}
				if (field["radio"]) {
					$('input[name=' + fieldID +  ']').val([fieldValue]);
				} else {
					$('#' + fieldID).prop('checked', fieldValue != 'false');
					if (fieldValue !== 'false' && typeof field["ph"] !== 'undefined') {
						if (placeholder.length > 0) {
							placeholder += ", ";
						}
						placeholder += field["ph"];
					}
				}
			}
		);
		
		if (placeholder.length > 0) {
			placeholder += ", ";
		}
		placeholder += "ㄓㄨˋㄧㄣ";		
		$('#q').prop('placeholder', placeholder);
	}
		
	$('#body').ready(function(){
		populate();
	});
	$('#searchOptionsForm').on('submit', function(e){
	      e.preventDefault();
    	      fieldsArray.forEach(
			function saveField(field) { 
				var fieldID = field["id"];
				if ( field["radio"]) {
					Cookies.set(fieldID, $('input[name=' + fieldID +  ']:checked').val(), { sameSite: 'strict',  expires: 36500});
				} else {
					Cookies.set(fieldID, $('#' + fieldID).prop('checked'), { sameSite: 'strict',  expires: 36500});					
				}
			}
		);
    	      $('#searchOptionsModal').modal('hide');
    	      location.reload();
	    });
	    
	    function searchOptionsCancel() {
	    	$('#searchOptionsModal').modal('hide');
	    	populate();
	    }
