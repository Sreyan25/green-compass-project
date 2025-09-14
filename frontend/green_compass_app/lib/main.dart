import 'package:flutter/material.dart';
import 'widgets/map_screen_widget.dart'; // our UI widget

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Green Compass',
      theme: ThemeData(
        primarySwatch: Colors.green,
      ),
      home: const MapScreenWidget(),
    );
  }
}
