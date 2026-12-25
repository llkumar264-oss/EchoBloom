/* AUTOMATICALLY GENERATED CODE DO NOT MODIFY */
/*   To generate run: "serverpod generate"    */

// ignore_for_file: implementation_imports
// ignore_for_file: library_private_types_in_public_api
// ignore_for_file: non_constant_identifier_names
// ignore_for_file: public_member_api_docs
// ignore_for_file: type_literal_in_constant_pattern
// ignore_for_file: use_super_parameters
// ignore_for_file: invalid_use_of_internal_member

// ignore_for_file: no_leading_underscores_for_library_prefixes
import 'package:serverpod/serverpod.dart' as _is;
import '../garden/garden_endpoint.dart' as _iluguok1;

class Endpoints extends _is.EndpointDispatch {
  @override
  void initializeEndpoints(_is.Server server) {
    initializeOwnEndpoints(server);
  }

  @override
  void initializeOwnEndpoints(_is.Server server) {
    var endpoints = <String, _is.Endpoint>{
      'garden': _iluguok1.GardenEndpoint()
        ..initialize(
          server,
          'garden',
          null,
        ),
    };
    connectors['garden'] = _is.EndpointConnector(
      name: 'garden',
      endpoint: endpoints['garden']!,
      methodConnectors: {
        'latest': _is.MethodConnector(
          name: 'latest',
          params: {
            'before': _is.ParameterDescription(
              name: 'before',
              type: _is.getType<int?>(),
              nullable: true,
            ),
          },
          call:
              (
                _is.Session session,
                Map<String, dynamic> params,
              ) async =>
                  (endpoints['garden'] as _iluguok1.GardenEndpoint).latest(
                    session,
                    before: params['before'],
                  ),
        ),
        'find': _is.MethodConnector(
          name: 'find',
          params: {
            'id': _is.ParameterDescription(
              name: 'id',
              type: _is.getType<int>(),
              nullable: false,
            ),
          },
          call:
              (
                _is.Session session,
                Map<String, dynamic> params,
              ) async => (endpoints['garden'] as _iluguok1.GardenEndpoint).find(
                session,
                params['id'],
              ),
        ),
        'plant': _is.MethodConnector(
          name: 'plant',
          params: {
            'title': _is.ParameterDescription(
              name: 'title',
              type: _is.getType<String>(),
              nullable: false,
            ),
            'artist': _is.ParameterDescription(
              name: 'artist',
              type: _is.getType<String>(),
              nullable: false,
            ),
            'source': _is.ParameterDescription(
              name: 'source',
              type: _is.getType<String>(),
              nullable: false,
            ),
            'signature': _is.ParameterDescription(
              name: 'signature',
              type: _is.getType<List<int>>(),
              nullable: false,
            ),
            'parentId': _is.ParameterDescription(
              name: 'parentId',
              type: _is.getType<int?>(),
              nullable: true,
            ),
          },
          call:
              (
                _is.Session session,
                Map<String, dynamic> params,
              ) async =>
                  (endpoints['garden'] as _iluguok1.GardenEndpoint).plant(
                    session,
                    params['title'],
                    params['artist'],
                    params['source'],
                    params['signature'],
                    parentId: params['parentId'],
                  ),
        ),
      },
    );
  }
}
