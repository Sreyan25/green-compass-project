import 'dart:convert';
import 'package:http/http.dart' as http;
import 'dart:io' show Platform;

class ApiService {
  final String baseUrl = Platform.isAndroid ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  Future<List<dynamic>> getBusinesses() async {
    final response = await http.get(Uri.parse('$baseUrl/businesses'));
    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load businesses');
    }
  }

  Future<double> calculateCarbon(String travelMode, int distance) async {
    final response = await http.post(
      Uri.parse('$baseUrl/calculate-carbon'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: jsonEncode(<String, dynamic>{
        'travel_mode': travelMode,
        'distance_km': distance,
      }),
    );
    if (response.statusCode == 200) {
      return json.decode(response.body)['co2e'];
    } else {
      throw Exception('Failed to calculate carbon footprint');
    }
  }
}