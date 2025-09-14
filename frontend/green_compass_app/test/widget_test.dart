import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:green_compass_app/widgets/map_screen_widget.dart'; // update according to your project name

void main() {
  testWidgets('MapScreenWidget UI loads correctly', (WidgetTester tester) async {
    // Build the widget
    await tester.pumpWidget(
      const MaterialApp(
        home: MapScreenWidget(),
      ),
    );

    // Verify the AppBar title
    expect(find.text('Green Compass Map'), findsOneWidget);

    // Verify the Map Placeholder exists
    expect(find.text('Map Placeholder'), findsOneWidget);

    // Verify Location ListTiles exist
    expect(find.text('Location 1'), findsOneWidget);
    expect(find.text('Location 2'), findsOneWidget);
    expect(find.byIcon(Icons.location_on), findsNWidgets(2));
  });
}
